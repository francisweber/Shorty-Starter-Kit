{% set count = data.slides|length %}
{% if count > 0 %}
<section class="sk-slider" data-slider aria-label="{{ data.label }}">
    <div class="sk-slider__track" data-slider-track{% if count > 1 %} tabindex="0" role="group" aria-label="{{ data.label }}"{% endif %}>
        {% for slide in data.slides %}
            <div class="sk-slider__slide" role="group" aria-label="{{ loop.index }} / {{ count }}">
                {% if slide.component is defined %}
                    {{ component(slide.component, slide.instance) }}
                {% else %}
                    {% include slide.partial only %}
                {% endif %}
            </div>
        {% endfor %}
    </div>
    {% if count > 1 %}
        <div class="sk-slider__controls" data-slider-controls hidden>
            <span class="sk-slider__arrow sk-slider__arrow--previous" data-slider-step="-1">
                {{ component('button', {label: data.previousLabel|default('Zurück'), variant: 'ghost', icon: 'arrow-right', iconOnly: true}, 'previous') }}
            </span>
            {% if data.pagination|default(false) %}
                <div class="sk-slider__pagination" role="group" aria-label="{{ data.paginationLabel|default('Seitenauswahl') }}">
                    {% for slide in data.slides %}
                        <button class="sk-slider__dot" type="button" aria-label="{{ loop.index }} / {{ count }}" data-slider-page="{{ loop.index0 }}"></button>
                    {% endfor %}
                </div>
            {% endif %}
            <span class="sk-slider__arrow sk-slider__arrow--next" data-slider-step="1">
                {{ component('button', {label: data.nextLabel|default('Weiter'), variant: 'ghost', icon: 'arrow-right', iconOnly: true}, 'next') }}
            </span>
            <span class="sk-slider__status{% if not data.showPosition|default(false) %} sk-slider__status--visually-hidden{% endif %}" data-slider-status role="status"></span>
        </div>
    {% endif %}
</section>
{% endif %}
