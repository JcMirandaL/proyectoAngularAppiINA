//archivo para guardar palabras secretas de los tokkens y otras configuraciones

//lo exporto como un objeto por defecto para usarloi en el controlador de autenticacion cuando se creen los tokkens jwt
export default {
    //la palabra secerta sirbve para firmar los tokkens jwt y verificar su validez
    jwtSecret: "palabra-secreta-para-jwt", //palabra secreta para firmar los tokkens jwt
}