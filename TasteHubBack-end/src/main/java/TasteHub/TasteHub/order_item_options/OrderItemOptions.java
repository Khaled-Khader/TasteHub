package TasteHub.TasteHub.order_item_options;


import TasteHub.TasteHub.order_items.OrderItem;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "order_item_options")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class OrderItemOptions {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "order_item_id")
    private OrderItem orderItem;

    @Column(name = "option_name_snapshot")
    private String optionNameSnapshot;

    @Column(name = "price_delta_snapshot")
    private double priceDeltaSnapshot;

}
