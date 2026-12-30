
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend.Models;

[Table("Registrations")]
public class Registration
{
    [Key]
    public int Id { get; set; }

    [Required]
    [MaxLength(100)]
    public string StudentName { get; set; } = string.Empty;

    [Required]
    [MaxLength(20)]
    public string Class { get; set; } = string.Empty;

    [Required]
    [MaxLength(10)]
    public string Section { get; set; } = string.Empty;

    [Required]
    [MaxLength(15)]
    public string StudentPhone { get; set; } = string.Empty;

    [Required]
    [MaxLength(15)]
    public string GuardianPhone { get; set; } = string.Empty;

    public DateTime RegistrationDate { get; set; }

    [Required]
    [MaxLength(20)]
    public string Status { get; set; } = "Pending";
}
