<div x-data="" class="col px-1">
    {{--@click="monitor==0 ? monitor='{{$slot}}' : monitor += '{{$slot}}'" --}}
    
    <button {{ $attributes->merge(['class' => 'btn btn-'.$type.' w-100']) }} 
            @click="console.log('{{$value}}')">

        {{--No btn de apagar ele irá mostrar o icone de backspace e não o nome--}}
        @if($value != 'backspace')
            {{$value}}
        @else
            {{$slot}}
        @endif

    </button>
    
</div>
