// Data Dummy User
let userList = [
    {
        id: 1,
        name: "bela",
        username: "istrijaemin",
        password: "12345",
        role: "admin"
    },
    {
        id: 2,
        name: "lala",
        username: "lalatrulala",
        password: "12345",
        role: "user"
    },
    {
        id: 3,
        name: "meilan",
        username: "ya yaudah",
        password: "12345",
        role: "user"
    },
    {
        id: 4,
        name: "lepi",
        username: "gitulah",
        password: "12345",
        role: "user"
    },
    {
        id: 5,
        name: "iqbal",
        username: "gatau ya",
        password: "12345",
        role: "user"
    },
    {
        id: 6,
        name: "rasya",
        username: "bokem",
        password: "12345",
        role: "user"
    },
    {
        id: 7,
        name: "dema",
        username: "lab1jos",
        password: "12345",
        role: "user"
    },
    {
        id: 8,
        name: "aloy",
        username: "apa ya",
        password: "12345",
        role: "user"
    },
    {
        id: 9,
        name: "pak yoyok",
        username: "ayamlaosenak",
        password: "12345",
        role: "user"
    },
    {
        id: 10,
        name: "david",
        username: "yangpenting",
        password: "12345",
        role: "user"
    }
];

// Nampilin semua user
function getAllUser(request, res) {
    return res.json({
        success: true,
        message: "All User have been loaded",
        data: userList
    })
}

// Cari user berdasarkan ID di parameter 
function getUser(request, res) {
    // Semua request dari parameter tipe datanya String, jadi harus di ubah ke Number
    let userID = Number(request.params.id) 
    // method array.find() berfungsi hanya untuk mencari satu data yang cocok dengan kondisi
    let userData = userList.find(u => u.id === userID);

    return res.json({
        success: true,
        message: "User has been loaded",
        data: userData
    })
}

// Menambahkan user menggunakan data yang direquest di body
function addUser(request, res) {
    let newData = {
        id: userList.length + 1, // Bagian ID tidak perlu di tulis di body
        name: request.body.name,
        username: request.body.username,
        password: request.body.password,
        role: request.body.role,
    }
    // Memasukkan data baru ke array user
    userList.push(newData)

    return res.json({
        status: "success",
        message: "User has been added",
        data: newData
    })
}

// Mengupdate data user menggunakan data yang direquest di body
function updateUser(request, res) {
    // Semua request dari parameter tipe datanya String, jadi harus di ubah ke Number
    let userID = Number(request.params.id)
    let newData = {
        id: userID, // Bagian ID tidak perlu di tulis di body
        name: request.body.name,
        username: request.body.username,
        password: request.body.password,
        role: request.body.role,
    }
    // Mehtod Object.assign() berfungsi untuk menimpa data lama dengan data baru
    Object.assign(userList[userID - 1], newData)

    return res.json({
        status: "success",
        message: "User has been updated",
        data: userList[userID - 1]
    })
}

// Mengexport semua function dan variabel yang dibutuhkan untuk file lain
module.exports = { userList, getAllUser, getUser, addUser, updateUser }