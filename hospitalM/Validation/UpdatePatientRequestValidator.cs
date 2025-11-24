using FluentValidation;
using hospitalM.DTOs;

namespace hospitalM.Validation;

public class UpdatePatientRequestValidator : AbstractValidator<UpdatePatientRequest>
{
    public UpdatePatientRequestValidator()
    {
        Include(new CreatePatientRequestValidator());
        RuleFor(x => x.Id).GreaterThan(0);
    }
}