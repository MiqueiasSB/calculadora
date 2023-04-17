captureKeys()
function captureKeys() {

    $(document).on('keydown', (event) => {
        const key = event.key;
        console.log(key)

      switch (key) {
        case ' ': $("#btn_AC").trigger('click');
        case '.': $("#btn_ponto").trigger('click');
        
        case 'Backspace': $("#btn_Backspace").trigger('click');
          
        case '+': $("#btn_sum").trigger('click');
        case '-': $("#btn_sub").trigger('click');
        case '/': $("#btn_div").trigger('click');
        case 'x': $("#btn_mult").trigger('click');
        case '=': $("#btn_equal").trigger('click');

        

      }

        if(!isNaN(key)){
          $("#btn_"+key).trigger('click');
        }
       
        return key;
    });

}

function mascara(monitor, key) {


    if (monitor == '0') {
        if (key == '.') {
            return '0.';
        } else {
            return key;
        }

    } else {

        let numero = monitor + key

        // Conta o número de ocorrências do caractere '.'
        const countDots = numero.split('.').length - 1;
        let firstDotIndex = numero.indexOf('.');

        // Se há mais de um ponto, remove os pontos extras
        if (countDots > 1) {
            const lastDotIndex = numero.lastIndexOf('.');
            if (firstDotIndex !== lastDotIndex) {
                numero = numero.slice(0, lastDotIndex) + numero.slice(lastDotIndex + 1);
            }
        }

        return numero;
        /*
        if (firstDotIndex < 0) {
            firstDotIndex = numero.length;
            //Se não existe ponto então posso utilizar o tamanho da variavel interira
        }


        let spaceCount = numero.split(' ').length -1 ;
        console.log(spaceCount);
        // Converte a string em um array de caracteres
        var chars = numero.split('');

        // Inverte o array para facilitar a adição de espaços
        chars.reverse();

        // Percorre o array adicionando espaços a cada três elementos
        for (var i = 3; i < chars.length; i += 4) {
            chars.splice((i), spaceCount, ' ');
        }

        // Reverte o array de volta para a ordem original
        chars.reverse();

        // Retorna a string com espaços adicionados
        return chars.join('');
*/



    }


}
