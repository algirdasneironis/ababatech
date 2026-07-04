import {
  Controller,
  Post,
  Body,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AuthDto } from './auth.dto';

@Controller('auth')
export class AuthController {
  private users: { username: string; password: string }[] = [];

  constructor(private jwtService: JwtService) {}

  @Post('register')
  register(@Body() body: AuthDto) {
    const exists = this.users.find((u) => u.username === body.username);
    if (exists) {
      throw new BadRequestException('Username already taken');
    }
    this.users.push({ username: body.username, password: body.password });
    return { message: 'Registered! You can now log in.' };
  }

  @Post('login')
  login(@Body() body: AuthDto) {
    const user = this.users.find((u) => u.username === body.username);
    if (!user) {
      throw new UnauthorizedException('This account does not exist');
    }
    if (user.password !== body.password) {
      throw new UnauthorizedException('Wrong password');
    }
    const token = this.jwtService.sign({ username: user.username });
    return { token, username: user.username };
  }
}
