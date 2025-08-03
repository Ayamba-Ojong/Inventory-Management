module.exports = (sequelize, DataTypes) => {

    const Users =  sequelize.define("Users", {
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING,
            unique: true,
        },
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        phone: {
            type: DataTypes.STRING,
            unique: true,
            allowNull: true,
        },
        gender: {
            type: DataTypes.STRING,
        }
        
        
    })
    return Users;
}