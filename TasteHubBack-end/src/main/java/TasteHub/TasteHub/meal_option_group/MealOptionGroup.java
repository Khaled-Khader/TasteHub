package TasteHub.TasteHub.meal_option_group;

import TasteHub.TasteHub.meal.Meal;
import TasteHub.TasteHub.meal_option.MealOption;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name="meal_option_groups")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MealOptionGroup {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "meal_id")
    private Meal meal;

   @Column(name = "name",nullable = false)
   private String name;

   @Column(name = "required")
   @Builder.Default
   private Boolean required=false;

   @Column(name = "min_select")
   @Builder.Default
    private Integer minSelect=0;

   @Column(name = "max_select")
   @Builder.Default
   private Integer maxSelect=1;

    @OneToMany(
            mappedBy = "optionGroup",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    @Builder.Default
    private List<MealOption> mealOptions=new ArrayList<>();
}
