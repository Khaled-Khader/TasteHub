package TasteHub.TasteHub.auth.DAOAuthentication.dto;

public record CheckDTO(
        UserResponseDTO user,
        String accessToken
) {
}
