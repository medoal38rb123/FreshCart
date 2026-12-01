export interface ForgotPasswordResponseType {
  statusMsg?: string;
  message: string;
}

export interface SendResetCodeRequestType {
  email: string;
}

export interface ResetCodeRequestType {
  resetCode: string;
}

export interface ResetPasswordRequestType {
  email: string;
  newPassword: string;
}
