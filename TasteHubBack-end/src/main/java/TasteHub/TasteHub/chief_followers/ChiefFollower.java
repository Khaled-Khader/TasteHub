package TasteHub.TasteHub.chief_followers;


import TasteHub.TasteHub.chief.Chief;
import TasteHub.TasteHub.user.User;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "chef_followers",
        uniqueConstraints = @UniqueConstraint(columnNames = {"chef_id", "customer_id"}))
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ChiefFollower {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "chef_id", nullable = false)
    private Chief chief;

    @ManyToOne
    @JoinColumn(name = "customer_id", nullable = false)
    private User follower;

    @Column(name = "created_at")
    private Instant createdAt;
}