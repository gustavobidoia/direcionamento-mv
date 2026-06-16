let mostrarMais = document.querySelector('.mostrar-mais')
let simul = document.getElementById('simul')
let treina = document.getElementById('treina')
let mostrarSistemasProd = document.querySelector('#prod .mostrar-sistemas')
let mostrarSistemasSimul = document.querySelector('#simul .mostrar-sistemas')
let mostrarSistemasTreina = document.querySelector('#treina .mostrar-sistemas')
let outrosSistemasProd = document.querySelectorAll('#prod .outros')
let outrosSistemasSimul = document.querySelectorAll('#simul .outros')
let outrosSistemasTreina = document.querySelectorAll('#treina .outros')
let setaProd = document.querySelector('#prod .mostrar-sistemas img')
let setaSimul = document.querySelector('#simul .mostrar-sistemas img')
let setaTreina = document.querySelector('#treina .mostrar-sistemas img')
let setaMostrarMais = document.querySelector('.mostrar-mais img')


let ocultarOutrosProd = 1
let ocultarOutrosSimul = 1
let ocultarOutrosTreina = 1
let ocultarMostrarMais = 1

mostrarMais.addEventListener("click", (ev) => {
    if (ocultarMostrarMais === 1) {
        simul.style.display = 'block'
        treina.style.display = 'block'
        setaMostrarMais.src = './imagens/seta-cima.svg'
        ocultarMostrarMais = 0
    } else {
        simul.style.display = 'none'
        treina.style.display = 'none'
        setaMostrarMais.src = './imagens/seta-baixo.svg'
        ocultarMostrarMais = 1
    }
})

mostrarSistemasProd.addEventListener("click", (ev) => {
    
    if (ocultarOutrosProd === 1) {
        outrosSistemasProd.forEach(sistema => {
            sistema.style.display = 'flex'
        })

        setaProd.src = './imagens/prod/seta-cima.svg'
        ocultarOutrosProd = 0

    } else {
        outrosSistemasProd.forEach(sistema => {
            sistema.style.display = 'none'
        })

        setaProd.src = './imagens/prod/seta-baixo.svg'
        ocultarOutrosProd = 1

    }
})

mostrarSistemasSimul.addEventListener("click", (ev) => {

    if (ocultarOutrosSimul === 1) {
        outrosSistemasSimul.forEach(sistema => {
            sistema.style.display = 'flex'
        })

        setaSimul.src = './imagens/simul/seta-cima.svg'
        ocultarOutrosSimul = 0

    } else {
        outrosSistemasSimul.forEach(sistema => {
            sistema.style.display = 'none'
        })

        setaSimul.src = './imagens/simul/seta-baixo.svg'
        ocultarOutrosSimul = 1

    }
})

mostrarSistemasTreina.addEventListener("click", (ev) => {

    if (ocultarOutrosTreina === 1) {
        outrosSistemasTreina.forEach(sistema => {
            sistema.style.display = 'flex'
        })

        setaTreina.src = './imagens/treina/seta-cima.svg'
        ocultarOutrosTreina = 0

    } else {
        outrosSistemasTreina.forEach(sistema => {
            sistema.style.display = 'none'
        })

        setaTreina.src = './imagens/treina/seta-baixo.svg'
        ocultarOutrosTreina = 1

    }
})
