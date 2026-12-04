document.getElementById("cep").addEventListener("blur", (evento)=> {
    const elemento = evento.target;
    const cepInformado = elemento.value;

    if(!(cepInformado.length === 8))
        return;

    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(response => response.json())
        .then(data => {
            if(!data.erro){
                document.getElementById("logradouro").value = data.logradouro;
                document.getElementById("bairro").value = data.bairro;
                document.getElementById("localidade").value = data.localidade;
                document.getElementById("estado").value = data.estado;
                
                const enderecoSalvo = {
                logradouro: data.logradouro,
                bairro: data.bairro,
                localidade: data.localidade,
                estado: data.estado
            };
            localStorage.setItem("enderecoSalvo" , JSON.stringify(enderecoSalvo))
            }
            else{
                alert('CEP nao encontrado')
            };
        })
        .catch(error => console.error('Erro cep nao identificado', error));
});
document.addEventListener("DOMContentLoaded", () => {
  const salvo = localStorage.getItem("enderecoSalvo");
  if (!salvo) return;

  const endereco = JSON.parse(salvo);
  if (endereco.cep) document.getElementById("cep").value = endereco.cep;
  if (endereco.logradouro) document.getElementById("logradouro").value = endereco.logradouro;
  if (endereco.bairro) document.getElementById("bairro").value = endereco.bairro;
  if (endereco.localidade) document.getElementById("localidade").value = endereco.localidade;
  if (endereco.estado) document.getElementById("estado").value = endereco.estado;
});