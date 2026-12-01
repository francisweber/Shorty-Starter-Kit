{%- set link = data.href is defined -%}
{%- set disabled = data.disabled|default(false) -%}
{%- set classes = 'sk-button sk-button--' ~ data.variant|default('primary') ~ ' sk-button--' ~ data.size|default('md') -%}
{%- set iconOnly = data.iconOnly|default(false) -%}
{%- if iconOnly -%}{%- set classes = classes ~ ' sk-button--icon-only' -%}{%- endif -%}
{%- if link -%}
    <a class="{{ classes }}"{% if iconOnly %} aria-label="{{ data.label }}"{% endif %}{% if disabled %} role="link" aria-disabled="true"{% else %} href="{{ data.href }}"{% endif %}>
{%- else -%}
    <button class="{{ classes }}"{% if iconOnly %} aria-label="{{ data.label }}"{% endif %} type="{{ data.type|default('button') }}"{% if disabled %} disabled{% endif %}>
{%- endif -%}
    {%- if data.icon is defined and data.iconPosition|default('start') == 'start' -%}
        {%- include 'components/icon/icon.tpl' with {data: {name: data.icon, size: 'sm'}} only -%}
    {%- endif -%}
    {% if not iconOnly %}<span>{{ data.label }}</span>{% endif %}
    {%- if data.icon is defined and data.iconPosition|default('start') == 'end' -%}
        {%- include 'components/icon/icon.tpl' with {data: {name: data.icon, size: 'sm'}} only -%}
    {%- endif -%}
{%- if link -%}</a>{%- else -%}</button>{%- endif -%}
