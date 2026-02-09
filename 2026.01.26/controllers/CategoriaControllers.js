import Categoria from '../models/Categoria.js'


async function index(req, res) {
    try {
    const categoria = await Categoria.getAllCategory();
    return res.json(categoria);
    }  catch (error) {
    console.log(error);
    return res.status(500).json({error: "erro ao buscar a categoria"});
    }     
}

async function store(req, res) {
    try {
    const categoria = req.body;
    
    await Categoria.createCategory(categoria);
    res.status(281).json({ message: "categoria cadastrada com sucesso!" });
    } catch (error) {
    res.status(500).json({ error: "Erro ao criar categoria" });
    }
}

async function update(req, res) {
try {
    const { id } = req.params
    const categoria = req.body

    console.log(id, categoria)

    await Categoria.upadateCategory(id, categoria);
    res.status(201).json({message: "Categoria atualizada com sucesso!"})
} catch (error) {
    res.json({error: " erro ao atualizar categoria"})
}
}

async function destroy(req, res) {
try {
    const {id} = req.params  
    
    await Categoria.deleteCategory(id);
    res.status(200).json({message: "Categoria apagada com sucesso!"})
} catch (error) {
    res.json({error: "erro ao apagar categoria"})
}

}

export default {index, store, update, destroy}
