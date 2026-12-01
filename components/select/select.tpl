{% set describedBy = [] %}
{% if data.help is defined %}{% set describedBy = describedBy|merge([data.id ~ '-help']) %}{% endif %}
{% if data.error is defined %}{% set describedBy = describedBy|merge([data.id ~ '-error']) %}{% endif %}
<div class="sk-field">
    <label class="sk-field__label" for="{{ data.id }}">{{ data.label }}</label>
    <select class="sk-field__control sk-select" id="{{ data.id }}" name="{{ data.name }}"{% if data.required|default(false) %} required{% endif %}{% if data.disabled|default(false) %} disabled{% endif %}{% if data.invalid|default(false) or data.error is defined %} aria-invalid="true"{% endif %}{% if describedBy %} aria-describedby="{{ describedBy|join(' ') }}"{% endif %}>
        {% for option in data.options %}
            <option value="{{ option.value }}"{% if option.disabled|default(false) %} disabled{% endif %}{% if data.value is defined and option.value is same as(data.value) %} selected{% endif %}>{{ option.label }}</option>
        {% endfor %}
    </select>
    {% if data.help is defined %}<p class="sk-field__help" id="{{ data.id }}-help">{{ data.help }}</p>{% endif %}
    {% if data.error is defined %}<p class="sk-field__error" id="{{ data.id }}-error">{{ data.error }}</p>{% endif %}
</div>
