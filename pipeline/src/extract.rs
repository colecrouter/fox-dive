use super::Features;
use oxc_ast::{ast::*, AstKind};
use oxc_ast_visit::Visit;
use sha2::{Digest, Sha256};
use std::fmt::Write;

// Keep a single postorder token tape. Nested bodies are slices of the same tape,
// so we don't need to revisit a subtree for each enclosing function.
#[derive(Default)]
pub struct Walker {
    pub obs: Features,
    #[cfg(feature = "native")]
    pub shapes: u32,
    #[cfg(feature = "native")]
    pub gates: u32,
    #[cfg(feature = "store-candidates")]
    parents: Vec<oxc_span::Span>,
    #[cfg(feature = "store-candidates")]
    pub candidates: Vec<[u32; 2]>,
    tape: String,
    count: usize,
    frames: Vec<(usize, usize)>,
}
impl Walker {
    fn prop(&mut self, s: &str) {
        if (s.len() >= 5 && s.encode_utf16().count() >= 5) || s.starts_with('ɵ') {
            self.obs.properties.insert(s.to_owned());
        }
    }
    fn key(&mut self, k: &PropertyKey) {
        if let PropertyKey::StaticIdentifier(id) = k {
            self.prop(id.name.as_str())
        }
    }
    fn string(&mut self, s: &str) {
        if s.len() >= 8 && s.encode_utf16().count() >= 8 {
            self.obs.strings.insert(s.to_owned());
        }
    }
    fn token(&mut self, name: &str, json: &str) {
        self.count += 1;
        self.tape.push_str(",[\"");
        self.tape.push_str(name);
        self.tape.push_str("\",");
        self.tape.push_str(json);
        self.tape.push(']');
    }
    fn end_body(&mut self) {
        let (start, count) = self.frames.pop().unwrap();
        if self.count - count >= 24 {
            let mut hash = Sha256::new();
            hash.update(b"[");
            hash.update(&self.tape.as_bytes()[start + 1..]);
            hash.update(b"]");
            let mut hex = String::with_capacity(24);
            for b in &hash.finalize()[..12] {
                write!(hex, "{b:02x}").unwrap();
            }
            self.obs.functions.insert(hex);
        }
        if self.frames.is_empty() {
            self.tape.clear();
            self.count = 0;
        }
    }
}
impl<'a> Visit<'a> for Walker {
    // Object rest patterns in acorn-walk visit only the argument.
    fn visit_object_pattern(&mut self, n: &ObjectPattern<'a>) {
        self.visit_binding_properties(&n.properties);
        if let Some(rest) = &n.rest {
            self.visit_binding_pattern(&rest.argument);
        }
        if !self.frames.is_empty() {
            self.token("ObjectPattern", r#""""#)
        }
    }
    fn visit_object_assignment_target(&mut self, n: &ObjectAssignmentTarget<'a>) {
        self.visit_assignment_target_properties(&n.properties);
        if let Some(rest) = &n.rest {
            self.visit_assignment_target(&rest.target);
        }
        if !self.frames.is_empty() {
            self.token("ObjectPattern", r#""""#)
        }
    }
    // acorn-walk visits the test before the body for both while forms.
    fn visit_do_while_statement(&mut self, n: &DoWhileStatement<'a>) {
        self.visit_expression(&n.test);
        self.visit_statement(&n.body);
        if !self.frames.is_empty() {
            self.token("DoWhileStatement", "\"\"");
        }
    }
    fn visit_property_key(&mut self, k: &PropertyKey<'a>) {
        if k.is_computed() {
            self.visit_expression(k.to_expression());
        }
    }
    #[cfg(feature = "store-candidates")]
    fn enter_node(&mut self, node: AstKind<'a>) {
        match node {
            AstKind::Function(f) => self.parents.push(f.span),
            AstKind::ArrowFunctionExpression(f) => self.parents.push(f.span),
            _ => {}
        }
    }
    fn leave_node(&mut self, node: AstKind<'a>) {
        use AstKind::*;
        #[cfg(feature = "native")]
        match node {
            ArrowFunctionExpression(a) if super::native::memo_hint(a) => self.gates |= 16,
            AssignmentExpression(a) if matches!(&a.left,AssignmentTarget::StaticMemberExpression(m) if m.property.name=="_trySubscribe") => {
                self.gates |= 1
            }
            StringLiteral(l)
                if matches!(l.value.as_str(), Some("~effect/Effect" | "effect/Effect")) =>
            {
                self.gates |= 2
            }
            TemplateLiteral(l)
                if l.expressions.is_empty()
                    && l.quasis[0].value.cooked.as_ref().is_some_and(|s| {
                        matches!(s.as_str(), Some("~effect/Effect" | "effect/Effect"))
                    }) =>
            {
                self.gates |= 2
            }
            ObjectExpression(o) if o.properties.len() >= 3 => {
                let mut keys = 0;
                for p in &o.properties {
                    if let ObjectPropertyKind::ObjectProperty(p) = p {
                        let name = match &p.key {
                            PropertyKey::StaticIdentifier(k) => k.name.as_str(),
                            PropertyKey::StaticStringLiteral(k) => {
                                k.value.as_str().unwrap_or_default()
                            }
                            _ => continue,
                        };
                        keys |= match name {
                            "getState" => 1,
                            "setState" => 2,
                            "subscribe" => 4,
                            "caseReducers" => 8,
                            "actions" => 16,
                            "reducer" => 32,
                            _ => 0,
                        };
                    }
                }
                if keys & 7 == 7 {
                    self.gates |= 4
                }
                if keys & 56 == 56 {
                    self.gates |= 8
                }
            }
            _ => {}
        }
        #[cfg(feature = "store-candidates")]
        match node {
            Function(_) | ArrowFunctionExpression(_) => {
                self.parents.pop();
            }
            ObjectExpression(n) if n.properties.len() >= 3 => {
                let mut mask = 0;
                for item in &n.properties {
                    if let ObjectPropertyKind::ObjectProperty(p) = item {
                        mask |= match p.key.static_name().as_ref().and_then(|k| k.as_str()) {
                            Some("setState") => 1,
                            Some("getState") => 2,
                            Some("subscribe") => 4,
                            _ => 0,
                        }
                    }
                }
                if mask == 7 {
                    if let Some(span) = self.parents.last() {
                        self.candidates.push([span.start, span.end]);
                    }
                }
            }
            _ => {}
        }
        match node {
            FormalParameters(_) => {
                self.frames.push((self.tape.len(), self.count));
                return;
            }
            Function(_) | ArrowFunctionExpression(_) => self.end_body(),
            StaticMemberExpression(n) => self.prop(n.property.name.as_str()),
            PrivateFieldExpression(n) => self.prop(n.field.name.as_str()),
            ObjectProperty(n) => self.key(&n.key),
            ObjectMethodProperty(n) => self.key(&n.key),
            MethodDefinition(n) => self.key(&n.key),
            ObjectExpression(n) if n.properties.len() >= 4 => {
                let mut mask = 0;
                for item in &n.properties {
                    if let ObjectPropertyKind::ObjectProperty(p) = item {
                        if let PropertyKey::StaticIdentifier(k) = &p.key {
                            mask |= match (k.name.as_str(), &p.value) {
                                ("setState", Expression::Identifier(_)) => 1,
                                ("getState", Expression::Identifier(_)) => 2,
                                ("getInitialState", Expression::ArrowFunctionExpression(_)) => 4,
                                ("subscribe", Expression::ArrowFunctionExpression(_)) => 8,
                                _ => 0,
                            };
                        }
                    }
                }
                self.obs.store |= mask == 15;
            }
            TemplateLiteral(t) if t.expressions.is_empty() => {
                if let Some(s) = t.quasis[0].value.cooked.and_then(|v| v.as_str()) {
                    self.string(s)
                }
            }
            StringLiteral(n) => {
                if let Some(s) = n.value.as_str() {
                    self.string(s)
                }
            }
            _ => {}
        }
        if self.frames.is_empty() {
            return;
        }
        // Map Oxc nodes onto the Acorn walker's ESTree representation.
        let mut num = ryu_js::Buffer::new();
        let mut detail = "";
        let mut json = None;
        let name = match node {
            ObjectExpression(_) => "ObjectExpression",
            TemplateLiteral(_) => "TemplateLiteral",
            MethodDefinition(_) => "MethodDefinition",
            ArrowFunctionExpression(_) => "ArrowFunctionExpression",
            IdentifierName(_)
            | LabelIdentifier(_)
            | Elision(_)
            | CatchParameter(_)
            | BindingProperty(_)
            | FormalParameterRest(_)
            | AssignmentTargetPropertyProperty(_)
            | AssignmentTargetPropertyIdentifier(_)
            | PrivateIdentifier(_) => return,
            FormalParameter(n) => {
                if n.initializer.is_some() {
                    "AssignmentPattern"
                } else {
                    return;
                }
            }
            IdentifierReference(_) | BindingIdentifier(_) => "Identifier",
            BindingRestElement(_) | AssignmentTargetRest(_) => "RestElement",
            ObjectProperty(_) | ObjectMethodProperty(_) => "Property",
            ArrayAssignmentTarget(_) => "ArrayPattern",
            ObjectAssignmentTarget(_) => "ObjectPattern",
            AssignmentTargetWithDefault(_) => "AssignmentPattern",
            FunctionBody(_) => "BlockStatement",
            Directive(_) => "ExpressionStatement",
            Function(f) => {
                if f.is_declaration() {
                    "FunctionDeclaration"
                } else {
                    "FunctionExpression"
                }
            }
            Class(c) => {
                if c.is_declaration() {
                    "ClassDeclaration"
                } else {
                    "ClassExpression"
                }
            }
            StaticMemberExpression(m) => {
                detail = m.property.name.as_str();
                "MemberExpression"
            }
            PrivateFieldExpression(m) => {
                detail = m.field.name.as_str();
                "MemberExpression"
            }
            ComputedMemberExpression(_) => "MemberExpression",
            ImportMeta(_) | NewTarget(_) => "MetaProperty",
            UpdateExpression(n) => {
                detail = n.operator.as_str();
                "UpdateExpression"
            }
            UnaryExpression(n) => {
                detail = n.operator.as_str();
                "UnaryExpression"
            }
            BinaryExpression(n) => {
                detail = n.operator.as_str();
                "BinaryExpression"
            }
            LogicalExpression(n) => {
                detail = n.operator.as_str();
                "LogicalExpression"
            }
            AssignmentExpression(n) => {
                detail = n.operator.as_str();
                "AssignmentExpression"
            }
            StringLiteral(n) => {
                detail = n.value.as_str().unwrap_or("�");
                "Literal"
            }
            BigIntLiteral(n) => {
                detail = n.value.as_str();
                "Literal"
            }
            NumericLiteral(n) => {
                json = Some(if n.value.is_finite() {
                    num.format(n.value)
                } else {
                    "null"
                });
                "Literal"
            }
            RegExpLiteral(_) => {
                json = Some("{}");
                "Literal"
            }
            NullLiteral(_) => {
                json = Some("null");
                "Literal"
            }
            BooleanLiteral(n) => {
                json = Some(if n.value { "true" } else { "false" });
                "Literal"
            }
            Program(_) => "Program",
            ThisExpression(_) => "ThisExpression",
            ArrayExpression(_) => "ArrayExpression",
            TaggedTemplateExpression(_) => "TaggedTemplateExpression",
            TemplateElement(_) => "TemplateElement",
            CallExpression(_) => "CallExpression",
            NewExpression(_) => "NewExpression",
            SpreadElement(_) => "SpreadElement",
            PrivateInExpression(_) => "PrivateInExpression",
            ConditionalExpression(_) => "ConditionalExpression",
            SequenceExpression(_) => "SequenceExpression",
            Super(_) => "Super",
            AwaitExpression(_) => "AwaitExpression",
            ChainExpression(_) => "ChainExpression",
            ParenthesizedExpression(_) => "ParenthesizedExpression",
            Hashbang(_) => "Hashbang",
            BlockStatement(_) => "BlockStatement",
            VariableDeclaration(_) => "VariableDeclaration",
            VariableDeclarator(_) => "VariableDeclarator",
            EmptyStatement(_) => "EmptyStatement",
            ExpressionStatement(_) => "ExpressionStatement",
            IfStatement(_) => "IfStatement",
            DoWhileStatement(_) => "DoWhileStatement",
            WhileStatement(_) => "WhileStatement",
            ForStatement(_) => "ForStatement",
            ForInStatement(_) => "ForInStatement",
            ForOfStatement(_) => "ForOfStatement",
            ContinueStatement(_) => "ContinueStatement",
            BreakStatement(_) => "BreakStatement",
            ReturnStatement(_) => "ReturnStatement",
            WithStatement(_) => "WithStatement",
            SwitchStatement(_) => "SwitchStatement",
            SwitchCase(_) => "SwitchCase",
            LabeledStatement(_) => "LabeledStatement",
            ThrowStatement(_) => "ThrowStatement",
            TryStatement(_) => "TryStatement",
            CatchClause(_) => "CatchClause",
            DebuggerStatement(_) => "DebuggerStatement",
            AssignmentPattern(_) => "AssignmentPattern",
            ObjectPattern(_) => "ObjectPattern",
            ArrayPattern(_) => "ArrayPattern",
            YieldExpression(_) => "YieldExpression",
            ClassBody(_) => "ClassBody",
            PropertyDefinition(_) => "PropertyDefinition",
            StaticBlock(_) => "StaticBlock",
            AccessorProperty(_) => "AccessorProperty",
            ImportExpression(_) => "ImportExpression",
            ImportDeclaration(_) => "ImportDeclaration",
            ImportSpecifier(_) => "ImportSpecifier",
            ImportDefaultSpecifier(_) => "ImportDefaultSpecifier",
            ImportNamespaceSpecifier(_) => "ImportNamespaceSpecifier",
            WithClause(_) => "WithClause",
            ImportAttribute(_) => "ImportAttribute",
            ExportDeclaration(_) => "ExportDeclaration",
            ExportNamedDeclaration(_) => "ExportNamedDeclaration",
            ExportFromDeclaration(_) => "ExportFromDeclaration",
            ExportDefaultDeclaration(_) => "ExportDefaultDeclaration",
            ExportAllDeclaration(_) => "ExportAllDeclaration",
            ExportSpecifier(_) => "ExportSpecifier",
            V8IntrinsicExpression(_) => "V8IntrinsicExpression",
            _ => return,
        };
        if let Some(j) = json {
            self.token(name, j)
        } else if detail.is_empty() {
            self.token(name, "\"\"")
        } else {
            self.token(name, &serde_json::to_string(detail).unwrap())
        }
    }
}
