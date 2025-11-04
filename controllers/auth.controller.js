const jwt = require("jsonwebtoken")
const { userList } = require("./user.controller")
const { res } = require("express")

const secret = "mokleters" 
// login
function authenticate(req, res) {
    const { username, password } = req.body

    // cari user berdasarkan username & password
    const dataUser = userList.find(
        u => u.username === username && u.password === password
    )
    // jika user ditemukan
    if (dataUser) {

        const payload = {
            id: dataUser.id,
            username: dataUser.username
        }
        const token = jwt.sign(payload, secret, { expiresIn: "1h" })

        return res.json({
            success: true,
            logged: true,
            message: "Authentication Success",
            token: token,
            data: dataUser
        })
    }

    // jika user tidak ditemukan
    return res.json({
        success: false,
        logged: false,
        message: "Authentication Failed. Invalid username or password"
    })
}

function authorize(req, res, next) {
    const authHeader = req.headers.authorization

    // jika header tidak ada
    if (!authHeader) {
        return res.json({
            success: false,
            auth: false,
            message: "Token Not Provided"
        })
    }
    // ambil token setelah kata 'Bearer'
    const token = authHeader.split(" ")[1]

    jwt.verify(token, secret, (err, decoded) => {
        if (err) {
            return res.json({
                success: false,
                auth: false,
                message: "Invalid or Expired Token"
            })
        }

        // token valid → simpan data ke req.user
        req.user = decoded
        next()
    })
}

module.exports = { authenticate, authorize }
