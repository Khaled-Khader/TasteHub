package TasteHub.TasteHub.meal_option;

import TasteHub.TasteHub.meal_option_group.MealOptionGroup;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "meal_options")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MealOption {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "option_group_id")
    private MealOptionGroup optionGroup;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "price_delta")
    @Builder.Default
    private double priceDelta = 0;

    @Column(name = "active")
    @Builder.Default
    private boolean active = true;


}
