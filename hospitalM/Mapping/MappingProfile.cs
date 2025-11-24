using AutoMapper;
using hospitalM.DTOs;
using hospitalM.Models;

namespace hospitalM.Mapping;

public class MappingProfile : Profile
{
    public MappingProfile()
    {
        CreateMap<Patient, PatientDto>();
        CreateMap<CreatePatientRequest, Patient>();
        CreateMap<UpdatePatientRequest, Patient>();

        CreateMap<Doctor, DoctorDto>();
        CreateMap<CreateDoctorRequest, Doctor>();
        CreateMap<UpdateDoctorRequest, Doctor>();

        CreateMap<Appointment, AppointmentDto>();
        CreateMap<CreateAppointmentRequest, Appointment>();
        CreateMap<UpdateAppointmentRequest, Appointment>();
    }
}