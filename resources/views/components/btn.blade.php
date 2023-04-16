<div class="col px-1">
    <button {{ $attributes->merge(['class' => 'btn btn-'.$type.' w-100']) }}>

        {{$slot}}
        
        </button>
        
        <script>
            function btn_click(){
                alert('ok')
            }
        </script>
</div>
