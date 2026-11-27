let contador = 0;

function apoyar(){
	
	contador++;
	
	document.getElementsById("contador").textContent = contador;
	
	if(contador === 1){
		
		alert("Gracias por apoyar la importancia del Peritaje Social Forense.");
	}
}
	

const btnTop = document.getElementsById("btnTop");

window.addEventListener("scroll", ()=>{
	
	if(window.scroll > 300){
		btnTop.style.display = "block";
	}
	else{
		btnTop.style.display = "none"
	}
	
});

btnTop.addEventListener("click", ()=>{
	
	window.scrollTo({
		top:0,
		behavior:"smooth"
	});
	
});

const form = document.getElementById("contactForm");

if(form){
	
	form.addEventListener("submit", function(e){
		e.preventDefault();
		
		const nombre = document.getElementById("nombre").value.trim();
		const correo = document.getElementById("correo").value.trim();
		const asunto = document.getElementById("asunto").value.trim();
		const mensaje = document.getElementById("mensaje").value.trim();
		const resultado = document.getElementById("resultado").value.trim();
		
if(
nombre === "" ||
correo === "" ||
asunto === "" ||
mensaje === ""
){
	resultado.innerHTML = "❌Debe completar todos los campos.";
	
	resultado.style.color = "red";
	
	return;
}

resultado.innerHTML = "✅Consulta enviada correctamente.";

resultado.style.color = "green";

form.reset();

	});
	
}