<div class="row row-cols-4 gx-3 gy-4">

    <x-btn type='outline-primary' value="AC"></x-btn>
    <x-btn type='outline-dark' value="+/-"></x-btn>
    <x-btn type='outline-dark' value="%"></x-btn>
    <x-btn type='outline-dark' value="/"></x-btn>

    <x-btn type='light' value="7"></x-btn>
    <x-btn type='light' value="8"></x-btn>
    <x-btn type='light' value="9"></x-btn>
    <x-btn type='outline-dark' value="×"></x-btn>

    <x-btn type='light' value="4"></x-btn>
    <x-btn type='light' value="5"></x-btn>
    <x-btn type='light' value="6"></x-btn>
    <x-btn type='outline-dark' value="-"></x-btn>

    <x-btn type='light' value="1"></x-btn>
    <x-btn type='light' value="2"></x-btn>
    <x-btn type='light' value="3"></x-btn>
    <x-btn type='outline-dark' value="+"></x-btn>

    <x-btn type='light' value="0"></x-btn>
    <x-btn type='light' value="."></x-btn>
    <x-btn type='danger' class="" value="backspace">
        <i class="bi bi-backspace-fill"></i>
    </x-btn>
    <x-btn type='outline-warning' value="="></x-btn>
</div>

<script>
    function mascara(monitor, key) {
       

        if (monitor == '0') {
            if(key == '.'){
                return '0.';
            }else{
                return key;
            }
            
        } else {

            numero = monitor + key
            
            // Conta o número de ocorrências do caractere '.'
            const countDots = numero.split('.').length - 1;

            // Se há mais de um ponto, remove os pontos extras
            if (countDots > 1) {
                const firstDotIndex = numero.indexOf('.');
                const lastDotIndex = numero.lastIndexOf('.');
                if (firstDotIndex !== lastDotIndex) {
                    numero = numero.slice(0, lastDotIndex) + numero.slice(lastDotIndex + 1);
                }
            }

            return numero;
            
        }


    }
</script>
