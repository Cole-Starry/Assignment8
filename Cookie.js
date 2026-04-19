class Cookie {

    getFortune() {
        const fortunes = require('./fortunes.json')
        const randomIndex = Math.floor(Math.random() * fortunes.length)
        return fortunes[randomIndex]
    }

}

module.exports = Cookie
