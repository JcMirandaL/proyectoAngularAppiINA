//controller para manejar la logica de negocio relacionada con autenticacion de usuarios: login, registro, etc.

//importo Request y Response de express para tipar los parametros de los metodos
import { Request, Response } from "express";
//importo el data source para acceder a la base de datos
import { AppDataSource } from "../data-source";
//importo la entidad Usuario para usarla en el repositorio
import { Usuario } from "../entities/Usuario";

//importo libreria jsonwebtoken para crear tokens de autenticacion
//el as * es para importar todo el modulo como jwt
import * as jwt from "jsonwebtoken"; 

//importo la configuracion para obtener la palabra secreta del jwt, sin llaves xq es un export default
import config from "../config/config";

//lo exporto para usarlo en las rutas de autenticacion
export class AuthController {
    // login, register, etc.
    
    //metodo para el login de usuarios es asincronico xq espera una respuesta de la base de datos, se ejecuta cuando llega una peticion de login
    //metodo para obtener el username y password para validar el login
    static login = async (req: Request, res: Response) => {
        // lógica de login

        try {
          
            //desestructuro el body de la req para obtener el userName y password
            const { userName, password } = req.body; 

            const repositorioUsuario = AppDataSource.getRepository(Usuario); //obtengo el repositorio de usuarios

            //busco un usuario con ese userName
            //await xq es una operacion asincronica debe esperar la respuesta de la base de datos
            const usuario = await repositorioUsuario.findOneBy({ userName });

            //si no existe el usuario
            if (!usuario) {
                //devuelvo un error 401 (unauthorized) con mensaje generico x seguridad
                return res.status(401).json({ message: "Datos incorrectos al autenticarse." });
            }

            //nota: una contraseña hasheada no se puede desencriptar, por lo que se hashea la contraseña ingresada y se compara con la hasheada almacenada
            //la libreria bcryptjs tiene un metodo para comparar la contraseña ingresada con la hasheada q se llama compareSync q lo tengo en la entidad Usuario con el metodo checkPassword
            
            //si el checkPassword devuelve false, la contraseña es incorrecta
            //checkPassword es un metodo de la entidad Usuario para comparar la contraseña ingresada con la hasheada, le paso el pasword ingresado por parametro al metodo
            if (!usuario.checkPassword(password)) {
                //devuelvo un error 401 (unauthorized) con mensaje generico x seguridad
                return res.status(401).json({ message: "Datos incorrectos al autenticarse." });
            }

            //si todo ok genero un token de autenticacion
            //jwt.sign crea el token
            const token = jwt.sign(
                //el payload es un espacio dentro del token para guardar informacion del usuario
                //payload del token con los datos del usuario, solo el id en este caso xq es lo minimo necesario
                { userId: usuario.id },
                config.jwtSecret, // palabra secreta para firmar el token, la tengo en el archivo de config.ts
                { expiresIn: "3m" } // tiempo de expiracion del token 3 minutos en este caso
            );

            //nota: CUANDO PASO LOS 3 MINUTOS DEL TOKEN HAY QUE HACER LOGIN OTRA VEZ CON LA RUTA http://localhost:3000/auth/login
    //  PARA OBTENER UN NUEVO TOKEN 
    // XQ EL TOKEN EXPIRA Y YA NO SERA VALIDO PARA HACER PETICIONES A LAS RUTAS PROTEGIDAS 
    // COMO ESTA en las rutas del archivo routes EL MIDDLEWARE DE checkJWT PARA VALIDAR EL TOKEN Y VOLVERLO A COLOCAR EN EL HEADER,
    //  MANUALMENTE EN POSTMAN O AUTOMATICAMENTE EN EL FRONTEND SI LO IMPLEMENTO ASI.

            const refreshToken = jwt.sign(
                //payload del refresh token, le agrego un campo type para diferenciarlo del token de acceso
                { userId: usuario.id, type: "refresh" }, 
                config.jwtSecret,
                // tiempo de expiracion del refresh token 7 dias en este caso
                { expiresIn: "7d" } 
            );

            
            //devuelvo un mensaje de exito 200 (ok)
            //ademas del token, usuario y rol del usuario para qque sepa su rol en el frontend y q puede o no hacer
            return res.status(200).json({ 
                token,
                refreshToken, 
                rol: usuario.rol,
                user: {
                    id: usuario.id,
                    userName: usuario.userName
                }
            });



        } catch (error) {
            //con codigo 500 indico que hubo un error del servidor
            return res.status(500).json({ 
                message: "Error al autenticarse." 
            });
        }
    };



    /**
   * REFRESH: Genera nuevo access token usando el refresh token
   * Se llama automáticamente cuando el access token expira
   */
  static refresh = async (req: Request, res: Response) => {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken) {
        return res.status(401).json({ message: "Refresh token requerido" });
      }

      // ✅ Validar que el refresh token sea válido
      const decoded = jwt.verify(
        refreshToken,
        config.jwtSecret
      ) as any;

      if (decoded.type !== "refresh") {
        return res.status(401).json({ message: "Token inválido" });
      }

      // ✅ Generar nuevo access token
      const newAccessToken = jwt.sign(
        { userId: decoded.userId },
        config.jwtSecret,
        { expiresIn: "3m" }
      );

      return res.status(200).json({
        accessToken: newAccessToken,
        expiresIn: "3m",
      });
    } catch (error) {
      return res.status(401).json({ message: "Refresh token expirado o inválido" });
    }
  };
  
  
}