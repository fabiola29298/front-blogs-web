import { container } from "tsyringe"

import { LoginRepoInterface } from "@/src/modules/auth/interfaces/login.repository.interface";
import { RegisterRepoInterface } from "@/src/modules/auth/interfaces/register.repository.interface";
import { RestLoginRepository } from "@/src/modules/auth/repositories/rest.login.repo";
import { RestRegisterRepo } from "@/src/modules/auth/repositories/rest.register.repo";
import { LoginUseCase } from "@/src/modules/auth/services/login.usecase";
import { ListPostsUseCase } from "../modules/posts/services/list-posts.usecase";
import { SearchPostsUseCase } from "../modules/posts/services/search-posts.usecase";

// export const loginRepo: LoginRepoInterface = new RestLoginRepo();
// export const registerRepo: RegisterRepoInterface = new RestRegisterRepo();

// export const loginUseCase = new LoginUseCase(loginRepo);



container.registerSingleton<LoginRepoInterface>("LoginRepoInterface", RestLoginRepository)
container.registerSingleton<RegisterRepoInterface>("RegisterRepoInterface", RestRegisterRepo)


container.registerSingleton(LoginUseCase)
container.registerSingleton(ListPostsUseCase)
container.registerSingleton(SearchPostsUseCase)
