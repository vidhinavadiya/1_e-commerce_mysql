const { filter } = require('../database/models');

class FilterRepository {
    //create filter
    static async findByFilter(categoryId, filterName) {
        return await filter.findOne({
            where: {
                categoryId,
                filterName
            }
        });
    }
    //create filter
    static async createFilter(filterData) {
        return await filter.create(
            filterData
        );
    }
    //get all filter
    static async findFilters() {
        return await filter.findAll();
    }
    //gey by id filter
    //update filter
    static async findById(filterId) {
        return await filter.findByPk(
            filterId
        );  
    }
    //get filter by categoryid 
    static async findCategoryId(categoryId) {
        return await filter.findAll({
            where : { 
                categoryId : categoryId 
            }
        });
    }
    //update filter
    static async updateById(filterId, filterData) {
        return await filter.update(filterData, {
            where : { 
                id : filterId 
            }
        });
    }
    //delete filter
    static async deleteById(filterId) {
        return await filter.destroy({
            where : { 
                id : filterId 
            }
        });
    }
}

module.exports = FilterRepository;