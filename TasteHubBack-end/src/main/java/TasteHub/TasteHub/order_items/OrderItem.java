package TasteHub.TasteHub.order_items;

import TasteHub.TasteHub.order.Order;
import TasteHub.TasteHub.order_item_options.OrderItemOptions;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "order_items")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "order_id")
    private Order order;

    @Column(name = "meal_id")
    private Long mealId;

    @Column(name = "meal_name_snapshot")
    private String mealNameSnapshot;

    @Column(name = "base_price_snapshot")
    private String basePriceSnapshot;

    @Column(name = "quantity")
    @Builder.Default
    private Integer quantity = 1;

    @OneToMany(
            mappedBy = "orderItem",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    @Builder.Default
    private List<OrderItemOptions> orderItemsOption = new ArrayList<>();

}
