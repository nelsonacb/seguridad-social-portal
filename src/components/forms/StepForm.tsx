import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { ChevronLeft, ChevronRight, Send, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '../ui/alert';
import FormStep from './FormStep';
import type { StepFormProps } from '../../interfaces';
import { getStepTitle, getStepDescription } from '@/utils';

const StepForm: React.FC<StepFormProps> = ({ tramite, onSubmit, onCancel }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string>('');

  // Agrupar campos por step
  const stepGroups = tramite.campos.reduce(
    (acc, campo) => {
      if (!acc[campo.step]) {
        acc[campo.step] = [];
      }
      acc[campo.step].push(campo);
      return acc;
    },
    {} as Record<number, typeof tramite.campos>,
  );

  const totalSteps = Object.keys(stepGroups).length;
  const currentStepFields = stepGroups[currentStep] || [];

  console.log(
    'StepForm - Current step:',
    currentStep,
    'Total steps:',
    totalSteps,
  );
  console.log('StepForm - Current step fields:', currentStepFields.length);

  // Configurar validación dinámica basada en el trámite
  const getValidationSchema = () => {
    // Aquí deberías importar el schema correspondiente según tramite.id
    // Por ahora retornamos un schema básico
    return undefined;
  };

  const form = useForm({
    resolver: getValidationSchema()
      ? zodResolver(getValidationSchema()!)
      : undefined,
    mode: 'onChange',
  });

  const { trigger, watch } = form;

  const nextStep = async () => {
    console.log('NextStep clicked - Current step:', currentStep);

    // Validar campos del step actual
    const fieldsToValidate = currentStepFields
      .filter((campo) => !campo.valorDe) // No validar campos de resumen
      .map((campo) => campo.id);

    console.log('Fields to validate:', fieldsToValidate);

    const isStepValid = await trigger(fieldsToValidate);
    console.log('Step valid:', isStepValid);

    if (isStepValid) {
      setCurrentStep((prev) => {
        const newStep = Math.min(prev + 1, totalSteps);
        console.log('Moving to step:', newStep);
        return newStep;
      });
    }
  };

  const prevStep = () => {
    console.log('PrevStep clicked - Current step:', currentStep);
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleFormSubmit = async () => {
    console.log('HandleFormSubmit called');

    // Verificar que estemos en el último paso
    if (currentStep !== totalSteps) {
      console.log('Not in last step, preventing submit');
      return;
    }

    // Verificar que el checkbox de confirmación esté marcado
    const confirmacionDatos = watch('confirmacionDatos');
    if (!confirmacionDatos) {
      setSubmitError(
        'Debe confirmar que los datos son correctos antes de enviar',
      );
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const formData = watch();
      console.log('Submitting form data:', formData);
      onSubmit(formData);
    } catch (error) {
      console.error('Submit error:', error);
      setSubmitError(
        'Error al enviar el trámite. Por favor, inténtelo nuevamente.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Prevenir envío automático del formulario
  const handleFormKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.target instanceof HTMLInputElement) {
      e.preventDefault();
      // Si estamos en el último paso y es el checkbox, permitir envío
      if (currentStep === totalSteps && e.target.type === 'checkbox') {
        return;
      }
      // En otros casos, ir al siguiente paso
      if (currentStep < totalSteps) {
        nextStep();
      }
    }
  };

  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className='max-w-4xl mx-auto space-y-6'>
      {/* Header del formulario */}
      <Card>
        <CardHeader>
          <CardTitle className='text-2xl'>{tramite.titulo}</CardTitle>
          <p className='text-muted-foreground'>{tramite.descripcion}</p>
        </CardHeader>
        <CardContent>
          <div className='space-y-4'>
            <div className='flex justify-between text-sm text-muted-foreground'>
              <span>
                Paso {currentStep} de {totalSteps}
              </span>
              <span>{Math.round(progress)}% completado</span>
            </div>
            <Progress
              value={progress}
              className='w-full'
            />
          </div>
        </CardContent>
      </Card>

      {/* Formulario - SIN onSubmit automático */}
      <div onKeyDown={handleFormKeyDown}>
        <FormStep
          step={currentStep}
          title={getStepTitle(currentStep)}
          description={getStepDescription(currentStep)}
          campos={currentStepFields}
          form={form}
          isActive={true}
        />

        {/* Error de envío */}
        {submitError && (
          <Alert
            variant='destructive'
            className='mt-4'
          >
            <AlertCircle className='h-4 w-4' />
            <AlertDescription>{submitError}</AlertDescription>
          </Alert>
        )}

        {/* Navegación */}
        <Card className='mt-6'>
          <CardContent className='pt-6'>
            <div className='flex justify-between'>
              <div className='space-x-2'>
                <Button
                  type='button'
                  className='dark:hover:bg-[var(--color-azul-claro)]'
                  variant='outline'
                  onClick={onCancel}
                >
                  Cancelar
                </Button>
                {currentStep > 1 && (
                  <Button
                    type='button'
                    variant='outline'
                    onClick={prevStep}
                  >
                    <ChevronLeft className='h-4 w-4 mr-2' />
                    Anterior
                  </Button>
                )}
              </div>
              <div className='space-x-2'>
                {currentStep < totalSteps ? (
                  <Button
                    type='button'
                    onClick={nextStep}
                  >
                    Siguiente
                    <ChevronRight className='h-4 w-4 ml-2' />
                  </Button>
                ) : (
                  <Button
                    type='button'
                    onClick={handleFormSubmit}
                    disabled={isSubmitting || !watch('confirmacionDatos')}
                  >
                    {isSubmitting ? (
                      'Enviando...'
                    ) : (
                      <>
                        <Send className='h-4 w-4 mr-2' />
                        Enviar Trámite
                      </>
                    )}
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Información adicional */}
      <Card>
        <CardHeader>
          <CardTitle className='text-lg'>Documentos Requeridos</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className='space-y-2'>
            {tramite.documentosRequeridos.map((doc, index) => (
              <li
                key={index}
                className='flex items-center gap-2 text-sm'
              >
                <div className='w-2 h-2 bg-primary rounded-full' />
                {doc}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default StepForm;
