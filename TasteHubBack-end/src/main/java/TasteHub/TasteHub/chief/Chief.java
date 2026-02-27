package TasteHub.TasteHub.chief;

import TasteHub.TasteHub.chief_followers.ChiefFollower;
import TasteHub.TasteHub.meal.Meal;
import TasteHub.TasteHub.order.Order;
import TasteHub.TasteHub.user.User;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "chiefs")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Chief  {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "user_id")
    private User user;

    @Column(name = "bio")
    private String bio;

    @Column(name = "rating_avg")
    @Builder.Default
    private Double ratingAvg = 1.0;

    @OneToMany(
            mappedBy = "chief",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private List<ChiefFollower> followers = new ArrayList<>();

    @OneToMany(
            mappedBy = "chief",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    @Builder.Default
    private List<Meal> meals = new ArrayList<>();

    @OneToMany(
            mappedBy = "chief"
    )
    @Builder.Default
    private List<Order> orders = new ArrayList<>();

}
