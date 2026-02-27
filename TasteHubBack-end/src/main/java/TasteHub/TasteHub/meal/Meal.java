package TasteHub.TasteHub.meal;

import TasteHub.TasteHub.favorites.Favorite;
import TasteHub.TasteHub.offer.Offer;
import TasteHub.TasteHub.chief.Chief;
import TasteHub.TasteHub.review.Review;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "meals")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Meal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    @ManyToOne
    @JoinColumn(name = "chef_id")
    private Chief  chief;

    @ManyToOne
    @JoinColumn(name = "offer_id", nullable = true)
    @Builder.Default
    private Offer offer=null;

    @OneToMany(
            mappedBy = "meal",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    @Builder.Default
    private List<Review> reviews = new ArrayList<>();

    @OneToMany(
            mappedBy = "meal",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    @Builder.Default
    private List<Favorite> favorites=new ArrayList<>();

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "description")
    private String description;

    @Column(name = "base_price",nullable = false)
    private double basePrice;

    @Column(name = "image_url")
    private String imageUrl;

    @Column(name = "active")
    @Builder.Default
    private boolean active=true;

    @Column(name = "created_at")
    @Builder.Default
    private Instant createdAt=Instant.now();

}
