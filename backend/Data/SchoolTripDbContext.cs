
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Data;

public class SchoolTripDbContext : DbContext
{
    public SchoolTripDbContext(DbContextOptions<SchoolTripDbContext> options)
        : base(options)
    {
    }

    public DbSet<Registration> Registrations => Set<Registration>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Registration>(entity =>
        {
            entity.Property(e => e.RegistrationDate)
                .HasDefaultValueSql("SYSDATETIME()")
                .ValueGeneratedOnAdd();

            entity.Property(e => e.Status)
                .HasDefaultValue("Pending")
                .ValueGeneratedOnAdd();
        });
    }
}
