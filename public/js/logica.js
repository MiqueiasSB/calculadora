capturebtns()

function capturebtns() {

    $(document).on('keydown', (event) => {
        const key = event.key;

        switch (key) {
            //case ' ': $("#btn_AC").trigger('click');
            case '.':
                $("#btn_ponto").trigger('click');
                break

            case 'Backspace':
                $("#btn_Backspace").trigger('click');
                break

            case '+':
                $("#btn_sum").trigger('click');
                break
            case '-':
                $("#btn_sub").trigger('click');
                break
            case '/':
                $("#btn_div").trigger('click');
                break
            case '*':
                $("#btn_mult").trigger('click');
                break

            case '=':
                $("#btn_equal").trigger('click');
                break
            case 'Enter':
                $("#btn_equal").trigger('click');
                break

            case ' ':
                $("#btn_AC    ").trigger('click');
                break

        }
        if (!isNaN(key) && key != '*') {

            $("#btn_" + key).trigger('click');
        }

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

function atributos(monitor, conta, res, btn) {
    //Para numeros e o ponto
    if (!isNaN(btn) || btn == '.') {

        if (monitor == '0') {
            if (btn == '.') {
                monitor = '0.';
            } else {
                monitor = btn;
            }


        } else {

            let numero = '';

            /*
                Res é respnsavel por verificar se o valor que está no monitor
                é a resposta ou o numero digitado pelo user.
                Se for a resposta então ao digitar ele vai substituir o valor
                Se não encrementa normalmente
            */
            if (res) {
                numero = btn
                res = false
            } else {
                numero = monitor + btn
            }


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
            monitor = numero;

        }
    }

    //Operaçoes aritimeticas
    if (btn == '+' || btn == '-' || btn == '/' || btn == 'x') {

        if (Math.sign(monitor) == -1 && conta != '') {

        }

        if (conta.indexOf("=") != -1) {

            conta = monitor + ' ' + btn;

        } else if (conta != '') {

            conta = conta + ' ' + monitor;
            monitor = eval(conta.replace('x', '*'));
            conta = monitor + ' ' + btn;


        } else {
           
            conta = monitor + ' ' + btn;
            
        }
        res = true;
    }

    if (btn == '=' && conta.indexOf("=") == -1) {
        if (Math.sign(monitor) == -1) {
            //Se  o o numero for negativo fica em parenteses
            conta = conta+' (' + monitor + ') ';
        } else {
            conta = conta + ' ' + monitor;
        }
        monitor = eval(conta.replace('x', '*'));
        conta = conta + ' ' + btn;

        res = true;
    }

    if (btn == 'AC') {
        monitor = 0
        conta = ''
        res = false
    }

    if (btn == 'backspace') {
        if (res) {
            conta = '';
        } else {
            monitor = monitor.substring(0, monitor.length - 1);
        }


        if (monitor == '') {
            monitor = '0';
        }
    }

    if (btn == '+/-') {
        monitor = monitor * -1;
    }
    if (btn == '%') {
        monitor = monitor / 100;
    }

    return {
        'monitor': monitor,
        'conta': conta,
        'res': res
    }
}
