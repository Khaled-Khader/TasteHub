package TasteHub.TasteHub.auth.DAOAuthentication;


import TasteHub.TasteHub.exception.UserNotFoundException;
import TasteHub.TasteHub.user.User;
import jakarta.validation.constraints.NotNull;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class AuthenticatonUserDetailsService implements UserDetailsService {

    private AuthenticationRepository authenticationRepository;

    public AuthenticatonUserDetailsService(AuthenticationRepository authenticationRepository) {
        this.authenticationRepository = authenticationRepository;
    }
    @Override
    public UserDetails loadUserByUsername(@NotNull String email) throws UsernameNotFoundException {

        User user=authenticationRepository.findByEmail(email);

        if(user==null){
            throw new UserNotFoundException(email);
        }

            return new AuthenticationUser(user);
    }
}
