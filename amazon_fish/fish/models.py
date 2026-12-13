from django.db import models
from backgrounds.models import Background

class Fish(models.Model):
    name = models.CharField('Название', max_length=150)
    latin_name = models.CharField('Латинское название', max_length=150, blank=True)
    description = models.TextField('Описание')
    habitat = models.CharField('Среда обитания', max_length=200, blank=True)
    image = models.ImageField('Изображение', upload_to='fish/')
    background = models.ForeignKey(
        Background, on_delete=models.SET_NULL, null=True, blank=True,
        related_name='fishes', verbose_name='Фон'
    )

    # Горизонтальное движение
    x = models.FloatField('X (%)', default=10)
    speed = models.FloatField('Скорость', default=1.0)
    direction = models.IntegerField('Направление (1 или -1)', default=1)

    # Вертикальная траектория (новая)
    y = models.FloatField('Y центр (%)', default=50)
    amplitude = models.FloatField('Амплитуда колебаний Y (%)', default=10.0,
                                  help_text='Насколько сильно рыба отклоняется вверх/вниз от центра')
    wave_speed = models.FloatField('Скорость волны', default=1.0,
                                   help_text='Частота вертикальных колебаний')

    size = models.PositiveIntegerField('Размер (px)', default=80)
    is_active = models.BooleanField('Активна в аквариуме', default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'Рыба'
        verbose_name_plural = 'Рыбы'
        ordering = ['name']

    def __str__(self):
        return self.name
