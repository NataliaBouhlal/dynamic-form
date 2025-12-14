import { useForm } from 'react-hook-form';
import style from '../DynamicForm/DynamicForm.module.css'


function DynamicForm() {

    const { register, handleSubmit, watch, formState: { errors } } = useForm();


    const firstFieldValue = watch("firstField");

    const onSubmit = (data) => {
        console.log("Данные из формы:", data);

        alert("Успешно зарегистрирован");

    }
    return (
        <form onSubmit={handleSubmit(onSubmit)} className={style.form}>

            <div className={style.field}>
                <label htmlFor="firstField">Первое поле</label>
                <input type="text" id="firstField" {...register("firstField", { required: "Первое поле обязательно к заполнению" })} />
                {errors.firstField && <p>{errors.firstField.message}</p>}
            </div>


            {firstFieldValue && (
                <div className={style.field}>
                    <label htmlFor="secondField">Второе поле</label>
                    <input
                        type="text"
                        id="secondField"
                        {...register('secondField', {
                            required: 'Второе поле обязательно к заполнению',
                        })}
                    />
                    {errors.secondField && <p>{errors.secondField.message}</p>}
                </div>
            )}

            <button className={style.btn} type="submit">Отправить</button>
        </form >

    )

}
export default DynamicForm;