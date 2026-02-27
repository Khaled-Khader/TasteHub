package TasteHub.TasteHub.order;

import TasteHub.TasteHub.chief.Chief;
import TasteHub.TasteHub.enums.ORDER_STATUS;
import TasteHub.TasteHub.order_items.OrderItem;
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
@Table(name = "orders")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "customer_id")
    private User customer;

    @ManyToOne
    @JoinColumn(name = "chef_id")
    private Chief chief;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private ORDER_STATUS status=ORDER_STATUS.PENDING;

    @Column(name = "total_price")
    @Builder.Default
    private Double totalPrice=0.0;

    @Column(name = "location_lat", nullable = false)
    private Double locationLat;

    @Column(name = "location_lng", nullable = false)
    private Double locationLng;


    @Column(name = "created_at")
    @Builder.Default
    private Instant createdAt=Instant.now();

    @OneToMany(
            mappedBy = "order",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    @Builder.Default
    private List<OrderItem> orderItems = new ArrayList<>();

}
