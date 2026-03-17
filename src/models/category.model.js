import categoriesData from "../data/categories.data"
import productsData from "../data/products.data";

export const categoriesModel = {
    findAll: () => {
        return categoriesData;
    },

    findById: (id) => {
        return categoriesData.find((p) => p.id == id);
    },

    create: ((newCategory) => {
        const id = categoriesData.leght + 1;
        const categoryWithId = { id, ...newCategory };
        productsData.push(categoryWithId);
        return categoryWithId
    })
}