<div x-data="" class="col px-1">
    
    @if(is_numeric($value) || $value == '.') {{--Apenas Numeros e o ponto--}}

        <button {{ $attributes->merge(['class' => 'btn btn-'.$type.' w-100']) }} 
                @click="monitor != '0' ?
                    monitor = monitor + '{{$value}}' 
                    : monitor = '{{$value}}'">

                {{$value}}
        </button>

    @else {{--Apenas Caracteres--}}

        <button {{ $attributes->merge(['class' => 'btn btn-'.$type.' w-100']) }} 
            @click="console.log('{{$value}}')">

        {{--No btn de apagar ele irá mostrar o icone de backspace e não o nome--}}
        @if($value != 'backspace')
            {{$value}}
        @else
            {{$slot}}
        @endif

        </button>

    @endif
    
</div>
