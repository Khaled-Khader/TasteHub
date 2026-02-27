package TasteHub.TasteHub.auth.DAOAuthentication.dto;
import lombok.Builder;


public record LoginRegisterResponseDTO(
        String accessToken,
        String refreshToken,
        UserResponseDTO userData
) {
}
