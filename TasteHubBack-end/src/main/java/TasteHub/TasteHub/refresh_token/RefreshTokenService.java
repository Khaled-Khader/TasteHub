package TasteHub.TasteHub.refresh_token;

import TasteHub.TasteHub.auth.JWT.JWTService;
import TasteHub.TasteHub.user.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;


import java.util.Date;


@Service
@Transactional
public class RefreshTokenService {

    private final RefreshTokenRepository refreshTokenRepository;
    private final JWTService jwtService;
    private final UserDetailsService userDetailsService;

    public RefreshTokenService(
            RefreshTokenRepository refreshTokenRepository,
            JWTService jwtService,
            UserDetailsService userDetailsService) {
        this.refreshTokenRepository = refreshTokenRepository;
        this.jwtService = jwtService;
        this.userDetailsService = userDetailsService;
    }


    public RefreshToken create(User user) {
        RefreshToken refreshToken =
                RefreshToken.builder()
                        .user(user)
                        .token(jwtService.generateToken(
                                user.getEmail(),
                                user.getRole().toString(),
                                        new Date(System.currentTimeMillis()+1000*60*60*24*7
                                )))
                        .build();

        refreshTokenRepository.save(refreshToken);
        return refreshToken;
    }

    public boolean checkToken(String token) {
        String email=jwtService.extractEmail(token);
        UserDetails userDetails=userDetailsService.loadUserByUsername(email);
        return jwtService.validateToken(token, userDetails);
    }

    public RefreshToken findByToken(String token) {
        return refreshTokenRepository.findByToken(token)
                .orElseThrow(() -> new RuntimeException("Refresh token not found"));
    }

}
