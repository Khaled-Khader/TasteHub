package TasteHub.TasteHub.coupons;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Entity
@Table(name = "coupons")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Coupon {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "code",unique = true,nullable = false)
    private String code;

    @Column(name = "discount_percentage")
    private Integer discountPercentage;

    @Column(name = "expiry_date")
    private Instant expiryDate;

    @Column(name = "active")
    @Builder.Default
    private Boolean active=true;

    @Transient
    public boolean isValid() {
        return active && (expiryDate == null || expiryDate.isAfter(Instant.now()));
    }

}
