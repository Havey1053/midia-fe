export interface RegisterUserInput {
  input: {
    email: string
    password: string
    username: string
    firstName: string
    lastName?: string
    dob: string
  }
}

export interface RegisterUserResp {
  register: {
    id: string
    message: string
  }
}
