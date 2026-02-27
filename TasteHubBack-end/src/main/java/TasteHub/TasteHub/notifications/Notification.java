package TasteHub.TasteHub.notifications;

import TasteHub.TasteHub.enums.NOTIFICATION_TYPES;
import TasteHub.TasteHub.user.User;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;


@Entity
@Table(name = "notifications")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Notification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    @Enumerated(EnumType.STRING)
    private NOTIFICATION_TYPES type;

    @Column(name = "title")
    private String title;

    @Column(name = "message")
    private String message;

    @Column(name = "is_read")
    @Builder.Default
    private boolean isRead=false;

    @Column(name = "created_at")
    @Builder.Default
    private Instant createdAt = Instant.now();


}
