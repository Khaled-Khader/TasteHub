package TasteHub.TasteHub.auth.DAOAuthentication;

import TasteHub.TasteHub.user.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AuthenticationRepository extends JpaRepository<User,Long> {
    User findByEmail(String email);
}
