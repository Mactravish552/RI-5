import Empresa from "./empresa";
import Endereco from "./endereco";
import Funcionario from "./funcionario";
import Telefone from "./telefone";
import Descritor from "./descritorEmpresa";

let endereco = new Endereco(123,"Av. Paulista", "Jaradim Paulista", "São Paulo")
let telefone = new Telefone("011", "9-9999-9999")
let funcionario = new Funcionario ("Tony Stark", "123456789", "999.999.999-99", endereco, telefone)
let funcionarios = [funcionario]
let telefones = [telefone]
let empresa = new Empresa("ABC LTDA", "Mercado Online", "888.888.888-88", endereco, funcionarios, telefones) //endereco dava errado sei lá por que e resolvi sei lá como

let descritor = new Descritor()
descritor.descrever(empresa)
