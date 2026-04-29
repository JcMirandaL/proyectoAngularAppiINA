//ESTE ES EL MODELO DE LOGIN, ES DECIR, LOS CAMPOS QUE SE VAN A ENVIAR AL API PARA HACER EL LOGIN, 
//Y LA RESPUESTA QUE SE VA A RECIBIR DEL API CUANDO SE HAGA EL LOGIN

//TDOS LOS NOIMBRES DE CAMPOS Y VALIDACIONES TIENEN QUE COINCIDIR CON EL API, SI NO, 
//EL LOGIN NO VA A FUNCIONAR, PORQUE EL API VA A DECIR QUE FALTAN CAMPOS O QUE LOS CAMPOS SON INVALIDO

export interface LoginModel {
    userName: string;
    password: string;
}

export interface LoginResponse {
    token: string;
    refreshToken: string;
    rol: string;
    user: {
        id: number;
        userName: string;
        password: string;
    };
}

export interface RefreshTokenRequest {
   
    refreshToken: string;
}

export interface RefreshTokenResponse{
    token: string;
    expiresIn: string;
}