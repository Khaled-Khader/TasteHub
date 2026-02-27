package TasteHub.TasteHub.auth.DAOAuthentication.dto;

import TasteHub.TasteHub.enums.USER_ROLE;

public record RegisterDTO(
        String email,
        String password,
        String name,
        USER_ROLE role,
        String bio,
        UserProfileDTO userProfileDTO
) {
}
