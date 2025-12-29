import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  Req,
  Res,
} from '@nestjs/common';
import { Response } from 'express';
import { AuthService } from './auth.service';
import { GoogleAuthGuard } from './guards/google-auth.guard';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

interface GoogleAuthPayload {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

interface UserPayload {
  id: string;
}

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get('google')
  @UseGuards(GoogleAuthGuard)
  googleAuth(): void {
    // Initiates Google OAuth flow
  }

  @Get('google/callback')
  @UseGuards(GoogleAuthGuard)
  async googleAuthRedirect(@Req() req: Express.Request, @Res() res: Response) {
    const googleUser = req.user as GoogleAuthPayload;
    const user = await this.authService.validateGoogleUser(googleUser);
    const tokens = await this.authService.login(user);

    // Redirect to frontend callback page with tokens in URL
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
    const callbackUrl = `${frontendUrl}/google/callback`;

    const params = new URLSearchParams({
      accessToken: tokens.accessToken,
      email: user.email,
      name: user.name || '',
      picture: user.avatar || '',
    });

    res.redirect(`${callbackUrl}?${params.toString()}`);
  }

  @Post('google')
  googleLogin(@Body() body: { token: string }) {
    // For frontend token-based login
    // This would verify the Google token and create session
    // Implementation depends on frontend Google OAuth flow
    return {
      message: 'Google login endpoint - implement based on frontend flow',
      token: body.token,
    };
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  async getProfile(@CurrentUser() user: UserPayload) {
    return this.authService.getProfile(user.id);
  }

  @Post('refresh')
  async refreshToken(@Body() body: { refreshToken: string }) {
    return this.authService.refreshToken(body.refreshToken);
  }

  @Post('logout')
  @UseGuards(JwtAuthGuard)
  logout() {
    // JWT is stateless, logout is handled on client side by removing tokens
    return { message: 'Logged out successfully' };
  }
}
