package TasteHub.TasteHub.user;

import TasteHub.TasteHub.auth.Verification.EmailVerificationToken;
import TasteHub.TasteHub.chief.Chief;
import TasteHub.TasteHub.chief_followers.ChiefFollower;
import TasteHub.TasteHub.enums.PROVIDER;
import TasteHub.TasteHub.enums.USER_ROLE;
import TasteHub.TasteHub.favorites.Favorite;
import TasteHub.TasteHub.notifications.Notification;
import TasteHub.TasteHub.order.Order;
import TasteHub.TasteHub.refresh_token.RefreshToken;
import TasteHub.TasteHub.review.Review;
import TasteHub.TasteHub.user_profile.UserProfile;
import TasteHub.TasteHub.wallet.Wallet;
import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name")
    private String name;

    @Column(name = "email")
    private String email;

    @Column(name = "password")
    private String password;

    @Enumerated(EnumType.STRING)
    @Column(name = "role")
    private USER_ROLE role;

    @Enumerated(EnumType.STRING)
    @Column(name = "provider")
    private PROVIDER provider;

    @Builder.Default
    @Column(name = "providerId")
    private String providerId=null;

    @Builder.Default
    @Column(name = "enabled")
    private boolean enabled = false;

    @Builder.Default
    @Column(name = "createdAt")
    private Instant createdAt = Instant.now();

    @Builder.Default
    @Column(name = "blocked")
    private boolean blocked = false;



    @OneToOne(
            mappedBy = "user",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private EmailVerificationToken emailVerificationToken;

    @OneToOne(
            mappedBy = "user",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private UserProfile userProfile;

    @OneToOne(
            mappedBy = "user",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private Chief  chief;

    @OneToOne(
            mappedBy = "user",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private RefreshToken refreshToken;


    @OneToMany(
            mappedBy = "follower",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private List<ChiefFollower> following = new ArrayList<>();

    @OneToMany(
            mappedBy = "customer",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    @Builder.Default
    private List<Order>  orders = new ArrayList<>();

    @OneToOne(
            mappedBy = "user",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private Wallet wallet;

    @OneToMany(
            mappedBy = "customer",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    @Builder.Default
    private List<Review>  reviews = new ArrayList<>();

    @OneToMany(
            mappedBy = "user",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    @Builder.Default
    private List<Favorite>   favorites = new ArrayList<>();

    @OneToMany(
            mappedBy = "user",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    @Builder.Default
    private List<Notification>  notifications = new ArrayList<>();

}
