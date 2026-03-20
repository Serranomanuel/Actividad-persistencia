import { categoriesModel } from "../models/category.model.js";
import { ProductModel } from "../models/product.model.js"

const getAllCategories = (req, res) => {
  const categories = categoriesModel.findAll();
  res.status(200).json({
    success: true,
    message: "Lista de categorías",
    data: categories,
    errors: [],
  });
};

const getCategoryById = (req, res) => {
  try {
    const { id } = req.params;
    const category = categoriesModel.findById(Number(id));
    // Validamos si la categoría existe
    if (!category) {
      return res.status(404).json({
        success: false,
        message: `Categoría con ID ${id} no encontrada`,
        data: [],
        errors: [],
      });
    }
    res.status(200).json({
      success: true,
      message: "Categoría encontrada correctamente",
      data: category,
      errors: [],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al procesar la búsqueda",
      data: [],
      errors: [],
    });
  }
};

const createCategory = (req, res) => {
  const { name } = req.body;
  // Validación simple
  if (!name) {
    return res.status(400).json({
      success: false,
      message: "El nombre es obligatorio",
      data: [],
      errors: [],
    });
  }

  const newCategory = categoriesModel.create({ name });
  res.status(201).json({
    success: true,
    message: "Categoría creada correctamente",
    data: newCategory,
    errors: [],
  });
};

const updateCategory = (req, res) => {
  const { id } = req.params;
  const updatedCategory = categoriesModel.update(Number(id), req.body);
  if (!updatedCategory) {
    return res.status(404).json({
      success: false,
      message: `Categoría con ID ${id} no encontrada`,
      data: [],
      errors: [],
    });
  }
  res.status(200).json({
    success: true,
    message: "Categoría actualizada correctamente",
    data: updatedCategory,
    errors: [],
  });
};

const deleteCategory = (req, res) => {
  try {
    const { id } = req.params;
    const categoryId = Number(id);

    // Validación: Verificar si la categoría tiene productos vinculados
    if (ProductModel.existsByCategoryId(categoryId)) {
      return res.status(409).json({
        success: false,
        message: "No se puede eliminar la categoría porque tiene recursos vinculados",
        data: [],
        errors: [],
      });
    }

    const isDeleted = categoriesModel.delete(categoryId);
    if (!isDeleted) {
      return res.status(404).json({
        success: false,
        message: `No se pudo eliminar: Categoría con ID ${id} no encontrada`,
        data: [],
        errors: [],
      });
    }
    res.status(200).json({
      success: true,
      message: "Categoría eliminada correctamente",
      data: [],
      errors: [],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al procesar la eliminación",
      data: [],
      errors: [],
    });
  }
};

export {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};