/**
 * Erro de aplicação com status HTTP associado.
 * Permite que as camadas de serviço sinalizem falhas de negócio
 * de forma controlada, tratadas pelo middleware de erros.
 */
export class AppError extends Error {
  public readonly statusCode: number;

  constructor(message: string, statusCode = 400) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    Object.setPrototypeOf(this, AppError.prototype);
  }
}
