<script>
 let count = $state(0)
 $effect(()=>{document.title=String(count)})
</script>
<button onclick={()=>count++}>{count}</button>
<style>button{color: teal}</style>
