package TasteHub.TasteHub.auth.Verification;

import TasteHub.TasteHub.user.User;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Entity
@Table(name = "email_verification_tokens")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class EmailVerificationToken {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    @JoinColumn(name = "user_id",nullable = false)
    @OneToOne(fetch = FetchType.LAZY)
    private User user;

    @Column(name = "token", nullable = false,unique = true)
    private String token;

    @Column(name = "expiry_date")
    private Instant expiryDate;

    @Column(name ="used")
    @Builder.Default
    private boolean used=false;

}
