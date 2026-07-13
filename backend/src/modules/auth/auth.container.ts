import { AuthRepository } from "./auth.repository.js";
import { AuthService } from "./auth.services.js";

const authRepository = new AuthRepository();
const authService =  new AuthService(authRepository);

export { authService };