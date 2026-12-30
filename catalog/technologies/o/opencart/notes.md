# OpenCart

The upstream OpenCart [3.0.3.8 header](https://github.com/opencart/opencart/blob/3.0.3.8/upload/catalog/view/theme/default/template/common/header.twig) and [4.1.0.3 header](https://github.com/opencart/opencart/blob/4.1.0.3/upload/catalog/view/template/common/header.twig) declare the common script. The [4.1.0.3 controller](https://github.com/opencart/opencart/blob/4.1.0.3/upload/catalog/controller/common/header.php) supplies the newer stylesheet path. The detector pairs the script and either stock catalog stylesheet. Both declarations can be observed before execution. The controls cover isolated paths, an admin layout, generic filenames and a filename suffix lookalike.

TODO: Verify alternative themes and asset optimizers that replace these declarations. Stock paths with query strings also need examples before expanding the selector.

## Popup icon

Uses the built-in outline. Reuse terms for the publisher's [OpenCart mark](https://www.opencart.com/) were not verified.
