const imagenes = document.querySelectorAll('.img-galeria');
const imageneslight = document.querySelector('.agregar-imagen');
const contenedorLinght = document.querySelector('.imagen-light');
const hamburguer1 = document.querySelector('hamburger');


imagenes.forEach(imagen =>{
    imagen.addEventListener('click',()=>{
        aparecerImagen(imagen.getAttribute('scr'))
    });
});
contenedorLinght.addEventListener('click',(e)=>{
    if(e.target !== imageneslight){
        contenedorLinght.classList.toggle('show')
        imageneslight.classList.toggle('showImage')
        hamburguer1.computedStyleMap.opacity = '1'

    }
});

const aparecerImagen = (imagen)=>{
    imageneslight.scr = imagen;
    contenedorLinght.classList.toggle('show');
    imageneslight.classList.toggle('showImagen');
    hamburguer1.computedStyleMap.opacity = '0'

}
