namespace hospitalM.DTOs;

public record AppointmentDto(int Id, int PatientId, int DoctorId, DateTime ScheduledAt, string Status, string? Notes);
